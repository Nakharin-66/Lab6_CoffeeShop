const { Coffee } = require('../models')

module.exports = {
  // GET /coffees
  async index (req, res) {
    try {
      const coffees = await Coffee.findAll()
      res.send(coffees)
    } catch (err) {
      res.status(500).send({ error: 'ดึงข้อมูลไม่สำเร็จ' })
    }
  },

  // POST /coffee
  async create (req, res) {
    try {
      const coffee = await Coffee.create(req.body)
      res.send(coffee)
    } catch (err) {
      res.status(500).send({ error: 'สร้างเมนูไม่สำเร็จ' })
    }
  },

  // PUT /coffee/:coffeeId
  async put (req, res) {
    try {
      await Coffee.update(req.body, {
        where: { id: req.params.coffeeId }
      })

      // 🔑 ต้องดึงข้อมูลที่แก้แล้วกลับมา
      const updatedCoffee = await Coffee.findByPk(req.params.coffeeId)
      res.send(updatedCoffee)
    } catch (err) {
      res.status(500).send({ error: 'แก้ไขไม่สำเร็จ' })
    }
  },

  // DELETE /coffee/:coffeeId
  async remove (req, res) {
    try {
      const coffee = await Coffee.findByPk(req.params.coffeeId)
      if (!coffee) {
        return res.status(404).send({ error: 'ไม่มีเมนูนี้' })
      }

      await coffee.destroy()
      res.send(coffee)
    } catch (err) {
      res.status(500).send({ error: 'ลบไม่สำเร็จ' })
    }
  },

  // GET /coffee/:coffeeId
  async show (req, res) {
    try {
      const coffee = await Coffee.findByPk(req.params.coffeeId)
      res.send(coffee)
    } catch (err) {
      res.status(500).send({ error: 'หาข้อมูลไม่เจอ' })
    }
  }
}

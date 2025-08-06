import { storageService } from "./async-storage.service"
import products from './data/product.json' assert {type: 'json'}

const PRODUCT_KEY = 'productDB'

export const productService = {
    query,
    getById,
    remove,
    save,
    getEmptyProduct
}

_initProductDB()

function _saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value))
}

function _initProductDB() {
    const stored = JSON.parse(localStorage.getItem(PRODUCT_KEY))
    if (!stored || !stored.length) _saveToStorage(PRODUCT_KEY, products)
}

async function query() {
    let products = await storageService.query(PRODUCT_KEY)
    return products
}

async function getById(productId) {
    return storageService.get(PRODUCT_KEY, productId)
}

async function remove(productId) {
    await storageService.remove(PRODUCT_KEY, productId)
}

async function save(product) {
  const items = await storageService.query(PRODUCT_KEY)

  if (product._id) {
    const existing = items.find(p => p._id === product._id)
    return storageService.put(PRODUCT_KEY, {
      ...product,
      number: existing?.number ?? product.number ?? 0
    })
  } else {
    const nextNumber = (items.length ? Math.max(...items.map(p => p.number || 0)) : 0) + 1
    return storageService.post(PRODUCT_KEY, {
      ...product,
      number: nextNumber
    })
  }
}


export function getEmptyProduct() {
    return {
        name: '',
        sku: '',
        description: '',
        type: '',
        marketingDate: _getWeekAgo()
    }
}

function _getWeekAgo() {
    const d = new Date()
    d.setDate(d.getDate() - 7)
    return d.toISOString().split('T')[0] // YYYY-MM-DD
}

// function _getToday() {
//     return new Date().toISOString().split('T')[0]
// }

// function _getRandomInt(min, max) {
//     return Math.floor(Math.random() * (max - min + 1)) + min
// }

// function _getRandomValue(arr) {
//     return arr[Math.floor(Math.random() * arr.length)]
// }

// function _generateRandomText(length = 20) {
//     const words = ['fresh', 'organic', 'premium', 'natural', 'product', 'best', 'farm', 'field', 'seasonal']
//     let text = ''
//     while (text.length < length) {
//         text += words[Math.floor(Math.random() * words.length)] + ' '
//     }
//     return text.trim()
// }

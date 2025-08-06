import { storageService } from "./async-storage.service"
import { utilService } from "./util.service"

import products from './data/product.json'

const PRODUCT_KEY = 'productDB'

export const productService = {
  query,
  getById,
  remove,
  save,
  getDefaultFilter,
  getEmptyProduct,
  getFilterFromSearchParams
}

_initProductDB()


function _initProductDB() {
  const stored = JSON.parse(localStorage.getItem(PRODUCT_KEY))
  if (!stored || !stored.length) utilService.saveToStorage(PRODUCT_KEY, products)
}

async function query(filterBy = {}) {
  console.log('🔍 QUERY with filter:', filterBy) // פה רואים את הקריאות האמיתיות
  const products = await storageService.query(PRODUCT_KEY)

  const term = (filterBy.term || '').toLowerCase().trim()
  const type = filterBy.type || ''
  const from = filterBy.dateFrom || ''
  const to = filterBy.dateTo || ''

  return products.filter(product => {
    if (type && product.type !== type) return false

    if (term) {
      const searchText = ((product.name || '') + ' ' + (product.sku || '')).toLowerCase()
      if (!searchText.includes(term)) return false
    }

    const productDate = product.marketingDate || ''
    if (from && productDate < from) return false
    if (to && productDate > to) return false

    return true
  })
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

function getFilterFromSearchParams(searchParams) {
  const filterBy = getDefaultFilter()

  const term = searchParams.get('term')
  if (term) filterBy.term = term.trim().slice(0, 80)

  const type = searchParams.get('type')
  if (['vegetable', 'fruit', 'field'].includes(type)) {
    filterBy.type = type
  }

  const dateFrom = searchParams.get('dateFrom')
  if (isValidDate(dateFrom)) filterBy.dateFrom = dateFrom

  const dateTo = searchParams.get('dateTo')
  if (isValidDate(dateTo)) filterBy.dateTo = dateTo

  return filterBy
}

function isValidDate(str) {
  return /^\d{4}-\d{2}-\d{2}$/.test(str)
}

function getDefaultFilter() {
  return {
    term: '',
    type: '',
    dateFrom: '',
    dateTo: ''
  }
}

function getEmptyProduct() {
  return {
    name: '',
    sku: '',
    description: '',
    type: '',
    marketingDate: utilService.getWeekAgo()
  }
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

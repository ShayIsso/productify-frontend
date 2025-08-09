import { productApi } from './product.api'
import { utilService } from './util.service'

export const productService = {
  query,
  getById,
  save,
  remove,
  getEmptyProduct,
  getFilterFromSearchParams,
  getDefaultFilter,
}

function query(filterBy) {
  return productApi.query(filterBy)
}

function getById(productId) {
  return productApi.getById(productId)
}

function save(product) {
  return productApi.save(product)
}

function remove(productId) {
  return productApi.remove(productId)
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

function getDefaultFilter() {
  return {
    term: '',
    type: '',
    dateFrom: '',
    dateTo: ''
  }
}

// function getFilterFromSearchParams(searchParams) {
//   const defaultFilter = getDefaultFilter()
//   const filterBy = {}
//   for (const field in defaultFilter) {
//     filterBy[field] = searchParams.get(field) || ''
//   }
//   return filterBy
// }


function getFilterFromSearchParams(searchParams) {
  const filterBy = getDefaultFilter()

  const term = searchParams.get('term')
  if (term) filterBy.term = term.trim().slice(0, 80)

  const type = searchParams.get('type')
  if (['vegetable', 'fruit', 'field'].includes(type)) {
    filterBy.type = type
  }

  const dateFrom = searchParams.get('dateFrom')
  if (utilService.isValidDate(dateFrom)) filterBy.dateFrom = dateFrom

  const dateTo = searchParams.get('dateTo')
  if (utilService.isValidDate(dateTo)) filterBy.dateTo = dateTo

  return filterBy
}
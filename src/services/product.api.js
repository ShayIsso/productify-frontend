import { httpService } from './http.service'

const BASE_URL = 'product/'

export const productApi = {
    query,
    getById,
    remove,
    save,
}

function query(filterBy) {
    return httpService.get(BASE_URL, filterBy)
}

function getById(productId) {
    return httpService.get(BASE_URL + productId)
}

function remove(productId) {
    return httpService.delete(BASE_URL + productId)
}

function save(product) {
    const method = product._id ? 'put' : 'post'
    const routeParam = product._id || ''

    return httpService[method](BASE_URL + routeParam, product)
}



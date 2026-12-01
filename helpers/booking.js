import axios from "axios";
import { BASE_URL } from "./config.js";

export const validBooking = {
  firstname: 'Anna',
  lastname: 'Test',
  totalprice: 150,
  depositpaid: true,
  bookingdates: {
    checkin: '2026-12-01',
    checkout: '2026-12-05',
  },
  additionalneeds: 'Breakfast',
};

async function request(method,endpoint, data = null, token = null) {
    const headers = { Accept: 'application/json' };

    if(token) {
        headers.Cookie = `token=${token}`;
    }

    return axios.request({
        method,
        url: `${BASE_URL}${endpoint}`,
        data,
        headers,
        validateStatus: () => true,
    });
}

export async function createBooking(data = validBooking) {
    return request('post', `/booking`, data);
    };

export async function getBooking(id) {
    return request('get', `/booking/${id}`);
    };   

export async function updateBooking(id, data, token) {
    return request('put', `/booking/${id}`, data, token);
}

export async function patchBooking(id,data, token) {
    return request('patch', `/booking/${id}`, data, token);
}

export async function deleteBooking(id, token) {
    return request('delete', `/booking/${id}`, null, token);
}
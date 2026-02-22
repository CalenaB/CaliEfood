import { createSlice } from '@reduxjs/toolkit'

const initialState = {
items: [],
isOpen: false,

    step: 'cart', // 'cart' | 'delivery' | 'payment'

    delivery: {
    receiver: '',
    address: '',
    city: '',
    zipCode: '',
    number: '',
    complement: ''
}
}

const cartSlice = createSlice({
name: 'cart',
initialState,
reducers: {
    addItem: (state, action) => {
    state.items.push(action.payload)
    state.isOpen = true
    state.step = 'cart'
    },

    removeItem: (state, action) => {
    state.items = state.items.filter(
        item => item.id !== action.payload
    )
    },

    openCart: (state) => {
    state.isOpen = true
    state.step = 'cart'
    },

    closeCart: (state) => {
    state.isOpen = false
    state.step = 'cart'
    },

    goToDelivery: (state) => {
    state.step = 'delivery'
    },

    goToPayment: (state) => {
    state.step = 'payment'
    },

    backToCart: (state) => {
    state.step = 'cart'
    },

    setDeliveryInfo: (state, action) => {
    state.delivery = action.payload
    },

    finishOrder: (state) => {
    state.items = []
    state.delivery = initialState.delivery
    state.isOpen = false
    state.step = 'cart'
    }
}
})

export const {
addItem,
removeItem,
openCart,
closeCart,
goToDelivery,
goToPayment,
backToCart,
setDeliveryInfo,
finishOrder
} = cartSlice.actions

export default cartSlice.reducer

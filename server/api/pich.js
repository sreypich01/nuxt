export default defineEventHandler(async (event)=>{
    
    // const { name } = getQuery(event)

    // const { age } = await readBody(event)

    const { data } = await $fetch('https://api.currencyapi.com/v3/latest?apikey=cur_live_iqtUNBl9pRb8BAoTFj0jXzVeUFzRI5etLt5lWhAa')

    return data
})
const prisma = require('../../config/prisma');

const getAll = async () => {
    try{
        const fares = await prisma.fares.findMany({
            where,
            include: {
                localities_fares_from_locality_idTolocalities: true,
                localities_fares_TO_locality_idTolocalities: true,
                vehicle_type: true
            };

            orderBy:[
                {from_locality_id:'asc'},
                {to_locality_id:'asc'},
                {price:'asc'},

            ]
        });
        

        }
    }catch() {

    }
}

const getone = () => {
    try{
        
    }catch() {
        
    }
}

const create = () => {
    try{
        
    }catch() {
        
    }
}

const update = () => {
    try{
        
    }catch() {
        
    }
};

const remove = () => {
    try{
        
    }catch() {
        
    }
};
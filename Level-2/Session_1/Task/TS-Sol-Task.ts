type ItemID = string | number ;
type ItemCategory = "electronics"|"books"|"personal";

enum ItemStatus{
    Lost="Lost",
    Found="Found",
    Returned="Returned"
};

let item21: ItemID = 30 ;
let item12: ItemID = "masri" ;
let buildingName = "Science Building";
let roomNumber = 205;

interface LostItem {
    id :ItemID ;
    name :string ;
    category :ItemCategory ;
    status :ItemStatus ;
    description? :string ; 
    readonly reportedAt : Date ; 
}

function reportItem(
    name: string,
    category: ItemCategory,
    id: ItemID,
    status: ItemStatus = ItemStatus.Lost
): LostItem {
return {
    id ,
    name ,
    category,
    status : status ,
    reportedAt : new Date() };
};

function findItem(
    items :LostItem[],
    id: ItemID
): LostItem  | undefined{
    const item =items.find((I)=> I.id == id);
    return item;
}
function checkID(id: ItemID) {
    if (typeof id === "number") {
        console.log(`${id}  , NUMBER `);
    } else {
        console.log(`${id}  , string`);      
    }
}
function wrapInResponseL<T>( id: T ,item :LostItem){
    if(id === item.id){
        return {
            success: true,
            Value : id
        }
    }else{
        return {
            success: false,
            Value : id
        }
    }
}

function wrapInResponseLS<T>( id: T ,items :LostItem[]){
    if(items.find((item)=>id === item.id)){
        return {
            success: true,
            Value : id
        }
    }else{
        return {
            success: false,
            Value : id
        }
    }
}
function updateItem(
    id: ItemID,
    updates: Partial<LostItem>,
    items: LostItem[]
): LostItem | undefined {

    const item = items.find((item) => item.id === id);

    if (!item) {
        return undefined;
    }

    Object.assign(item, updates);

    return item;
}

    class RescueTeam {
        readonly teamName: string;
        private reportedItems: LostItem[] = [];
        constructor(teamName: string) {
            this.teamName = teamName;
        }
        additem (item:LostItem ){this.reportedItems.push(item);};
        displayed (){
           this.reportedItems.forEach((i)=>{console.log(i)})
        };
    }
const item1 : LostItem ={
    id: 110 ,
    name : "book" ,
    category :"books",
    status : ItemStatus.Lost ,
    reportedAt : new Date() 
};

const item2 : LostItem ={
    id: "one" ,
    name : "labtop" ,
    category :"electronics",
    status : ItemStatus.Lost ,
    reportedAt : new Date() ,
    description : "lenovo or dell"
};

const item3 = reportItem(
    "Headphones",
    "electronics",
    105
);

const item4 = reportItem(
    "Math Book",
    "books",
    106,
    ItemStatus.Found
);
const reportedItems: LostItem[] = [
    item1,
    item2,
    item3
];
let locations: [string, number] = ["Science Building", 205];
console.log(`he lost item is located at ${locations[0]}, bulding nuimber${locations[1]}`);
const result = findItem(reportedItems, 105);
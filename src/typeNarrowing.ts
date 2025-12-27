function getChai(kind: string | number) {
  if (typeof kind === "string") {
    return `Making ${kind}...`;
  }
  return `Chai order: ${kind}`;
}

function serveChai(message?: string) {
  if (message) {
    return `serving ${message}`;
  }

  return `Serving default masala chai`;
}

function orderChai(size: "medium" | "small" | "large" | number) {
  if (size == "small") {
    return `Small cutting chai...`;
  }
  if (size == "medium" || size == "large") {
    return `Make extra chai`;
  }

  return `Chai order: ${size}`;
}

class kulhadChai {
  serve() {
    return `Serving kulhad chai`;
  }
}

class cutting {
  serve() {
    return `Serving cutting chai`;
  }
}

function serve(chai: kulhadChai | cutting) {
  if (chai instanceof kulhadChai) {
    return chai.serve();
  }

  return chai.serve();
}

type chaiOrder = {
  type: string;
  sugar: number;
};

function isChaiOrder(obj: any): obj is chaiOrder {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type == "string" &&
    typeof obj.sugar == "number"
  );
}

function giveChai(item: chaiOrder | string) {
  if (isChaiOrder(item)) {
    return `Serving ${item.type} with ${item.sugar}`;
  }

  return `Serving ${item}`;
}

type masalaChai = {
  type: "masala",
  spiceLevel : number
}

type gingerChai = {
  type: "ginger",
  amount : number
}

type elaichiChai = {
  type: "elaichi",
  aroma : number
}

type Chai = masalaChai | gingerChai | elaichiChai //type narrowing

function MakeChai(order: Chai){
  switch (order.type) {
    case "masala":            // suggestions
      return `Masala chai`
      break;
  
    case "elaichi":
      return `elaihi chai`
      break;
  
    case "ginger":
      return `ginger chai`
      break;
  
    default:
      break;
  }
}

function brew(order: masalaChai | gingerChai){
  if("spiceLevel" in order){

  }
}

// function isStringArray(array:unknown): array is string[]{

// }
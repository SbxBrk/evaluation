
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [10,0,536870887,16,10000,65535];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return 0.753713967387841;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v2, Symbol.toPrimitive, { writable: true, value: f3 });
FuzzerInjectionPoint(6);
const v7 = `
FuzzerInjectionPoint(7);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(8);
`;
FuzzerInjectionPoint(9);
const v11 = JSON.stringify({ type: v7, [v2]: 14 });
FuzzerInjectionPoint(10);
class C12 {

}
FuzzerInjectionPoint(12);
gc();
FuzzerInjectionPoint(13);
JSON.parse(v11);
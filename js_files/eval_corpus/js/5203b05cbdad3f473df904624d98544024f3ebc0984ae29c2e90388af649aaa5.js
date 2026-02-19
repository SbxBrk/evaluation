
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return /(^xxx$[4zeU\p{General_Category=Decimal_Number}*])/msg.exec(a2);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C6 {

}
FuzzerInjectionPoint(6);
const v7 = {};
FuzzerInjectionPoint(7);
v7.getPrototypeOf = f0;
FuzzerInjectionPoint(8);
const v9 = new Proxy(C6, v7);
FuzzerInjectionPoint(9);
v9.__lookupSetter__(f0, C6, v9);
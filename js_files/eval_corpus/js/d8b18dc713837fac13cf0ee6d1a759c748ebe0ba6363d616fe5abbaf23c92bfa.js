
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    return ("1073741823")[2];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(7);
const v8 = [1,-2147483649,5,-10,23818,0,2147483649];
FuzzerInjectionPoint(8);
Reflect.preventExtensions(v8);
FuzzerInjectionPoint(9);
const v11 = [2334,C1];
FuzzerInjectionPoint(10);
Reflect.apply(v11.indexOf, v8, v11);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return C0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v2 = [33178,-1538714954,-536870912,288788482,-4096];
FuzzerInjectionPoint(7);
const v3 = [1,-2147483649,5,-10,23818,0,2147483649];
FuzzerInjectionPoint(8);
Reflect.preventExtensions(v3);
FuzzerInjectionPoint(9);
const v6 = [f1,C0];
FuzzerInjectionPoint(10);
Reflect.apply(v2.indexOf, v3, v6);
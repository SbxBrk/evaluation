
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [33178,-1538714954,-536870912,288788482,-4096];
FuzzerInjectionPoint(5);
const v2 = [1,-2147483649,5,-10,23818,0,2147483649];
FuzzerInjectionPoint(6);
v2[5] = v2;
FuzzerInjectionPoint(7);
const v4 = [f0,v1];
FuzzerInjectionPoint(8);
Reflect.apply(v1.indexOf, v2, v4);
FuzzerInjectionPoint(9);
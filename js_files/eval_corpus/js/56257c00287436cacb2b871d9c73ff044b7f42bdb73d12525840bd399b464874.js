
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2741228643248723,-614177.5355846,-940.4875369542253,1000000000000.0];
FuzzerInjectionPoint(2);
const v1 = [1,-2147483649,5,-10,23818,0,2147483649];
FuzzerInjectionPoint(3);
Reflect.preventExtensions(v1);
FuzzerInjectionPoint(4);
Reflect.apply(v0.indexOf, v1, v0);
FuzzerInjectionPoint(5);
for (let i8 = 0, i9 = 10; i9; i9--) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
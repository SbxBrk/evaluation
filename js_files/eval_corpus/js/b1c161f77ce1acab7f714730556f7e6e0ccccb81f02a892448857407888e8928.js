
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([])["entries"]();
FuzzerInjectionPoint(2);
const v3 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    Object.defineProperty({}, "d", { writable: true, configurable: true, enumerable: true, value: v2 });
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4().findLast(f4);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(([4,-61572,9,1957989437,1073741824,128,-2]).__proto__, 0, { enumerable: true, value: "undefined" });
FuzzerInjectionPoint(2);
const v4 = -Infinity;
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
        let [...v8] = arguments;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const t8 = f5();
FuzzerInjectionPoint(10);
t8();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(12);
f5(-921351923, v4);
FuzzerInjectionPoint(13);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Object.defineProperty(v1, 7, { configurable: true, enumerable: true, get: f2 });
FuzzerInjectionPoint(7);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(8);
            return arguments;
FuzzerInjectionPoint(9);
            return [0, 10];
FuzzerInjectionPoint(10);
        })();

        v1.length, i6;

        ) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();
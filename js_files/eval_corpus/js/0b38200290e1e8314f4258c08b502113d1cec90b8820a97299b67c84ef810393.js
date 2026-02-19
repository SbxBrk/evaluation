
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(3);
        function f10(a11) {
FuzzerInjectionPoint(4);
            return BigInt64Array;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        Object.defineProperty(a7, "g", { configurable: true, enumerable: true, set: f10 });
FuzzerInjectionPoint(7);
        Object.defineProperty({}, "h", { writable: true, enumerable: true, value: a9 });
FuzzerInjectionPoint(8);
        return a3;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    let v13;
FuzzerInjectionPoint(11);
    try { v13 = f6(9, BigInt64Array, 9); } catch (e) {}
FuzzerInjectionPoint(12);
    f6(f6);
FuzzerInjectionPoint(13);
    return v13;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2(f2, BigInt64Array, BigInt64Array);
FuzzerInjectionPoint(19);
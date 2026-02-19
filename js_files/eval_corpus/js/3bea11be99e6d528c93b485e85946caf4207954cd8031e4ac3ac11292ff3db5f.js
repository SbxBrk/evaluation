
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        return f3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function F7(a9, a10, a11) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(("boolean").__proto__, 3, { writable: true, enumerable: true, value: F7 });
FuzzerInjectionPoint(9);
    class C13 {

    }
FuzzerInjectionPoint(11);
    const v14 = [1000000000000.0,1.707640977331252];
FuzzerInjectionPoint(12);
    function f15(a16, a17) {
FuzzerInjectionPoint(13);
        const v19 = Array(a16);
FuzzerInjectionPoint(14);
        function f20() {
FuzzerInjectionPoint(15);
            return F7;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        function f21(a22) {
FuzzerInjectionPoint(18);
            function f23() {
FuzzerInjectionPoint(19);
                return f23;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            return f23;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        Object.defineProperty(v19, Symbol.isConcatSpreadable, { enumerable: true, get: f20, set: f21 });
FuzzerInjectionPoint(24);
        const v26 = { __proto__: v19 };
FuzzerInjectionPoint(25);
        v26[Symbol.isConcatSpreadable] = v19;
FuzzerInjectionPoint(26);
        v26[Symbol.isConcatSpreadable] = f3;
FuzzerInjectionPoint(27);
        return v26.concat();
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    return f15(f3, f15(v14, f0));
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f0(f0(f0, f0), f0);
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(33);
f0();
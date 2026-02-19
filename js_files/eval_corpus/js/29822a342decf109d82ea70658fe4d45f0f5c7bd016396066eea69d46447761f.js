
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = /XG+/my;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
        function f9() {
FuzzerInjectionPoint(5);
            for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(6);
                new Int16Array(a8, a4);
FuzzerInjectionPoint(7);
                Int16Array <<= Int16Array;
FuzzerInjectionPoint(8);
                v0 = v10;
FuzzerInjectionPoint(9);
                function F13(a15, a16) {
FuzzerInjectionPoint(10);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
                new F13();
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            const v18 = [2.220446049250313e-16];
FuzzerInjectionPoint(15);
            function f19(a20, a21, a22) {
FuzzerInjectionPoint(16);
                ({}).o(v18);
FuzzerInjectionPoint(17);
                return a21;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            f19(f19, f5, f5);
FuzzerInjectionPoint(20);
            return a7;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        Object.defineProperty(f9, "toString", { writable: true, enumerable: true, value: f9 });
FuzzerInjectionPoint(23);
        f9.toString(a2, f9);
FuzzerInjectionPoint(24);
        return f1;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    try { f5(); } catch (e) {}
FuzzerInjectionPoint(27);
    return v0;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v28 = f1();
FuzzerInjectionPoint(30);
f1();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(32);
f1(v0, f1, v28);
FuzzerInjectionPoint(33);
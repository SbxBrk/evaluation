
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
                new Int16Array();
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
                new F13(Int16Array, f1);
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            return v0;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        Object.defineProperty(f9, "toString", { writable: true, enumerable: true, value: f9 });
FuzzerInjectionPoint(17);
        f9.toString();
FuzzerInjectionPoint(18);
        return f1;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    let v19;
FuzzerInjectionPoint(21);
    try { v19 = f5(); } catch (e) {}
FuzzerInjectionPoint(22);
    return v19;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f1(f1, f1, v0);
FuzzerInjectionPoint(25);
f1();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(27);
f1();
FuzzerInjectionPoint(28);
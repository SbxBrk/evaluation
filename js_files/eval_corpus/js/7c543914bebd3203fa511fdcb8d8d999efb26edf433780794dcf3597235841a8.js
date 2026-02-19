
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array(256);
FuzzerInjectionPoint(2);
new Int32Array(257);
FuzzerInjectionPoint(3);
new Int8Array(2731);
FuzzerInjectionPoint(4);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(5);
    try { a14(4, a13, a14, 4); } catch (e) {}
FuzzerInjectionPoint(6);
    function f17(a18, a19, a20) {
FuzzerInjectionPoint(7);
        function f21(a22, a23, a24) {
FuzzerInjectionPoint(8);
            let v25 = 1734;
FuzzerInjectionPoint(9);
            function f27() {
FuzzerInjectionPoint(10);
                function f28(a29) {
FuzzerInjectionPoint(11);
                    return f28;
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
                function f30() {
FuzzerInjectionPoint(14);
                    return a15;
FuzzerInjectionPoint(15);
                }
FuzzerInjectionPoint(16);
                function f31() {
FuzzerInjectionPoint(17);
                    v25 ^= 1073741824;
FuzzerInjectionPoint(18);
                    return a18;
FuzzerInjectionPoint(19);
                }
FuzzerInjectionPoint(20);
                f30.constructor = f31;
FuzzerInjectionPoint(21);
                const t20 = f30.constructor;
FuzzerInjectionPoint(22);
                t20();
FuzzerInjectionPoint(23);
                return a24;
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            f27.apply(1073741824);
FuzzerInjectionPoint(26);
            return f27();
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        f21(a19, a18);
FuzzerInjectionPoint(29);
        f21(f21, a19, a20);
FuzzerInjectionPoint(30);
        return a18;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    f17(a15, f12, f17);
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f12(4, f12);
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(36);
f12();
FuzzerInjectionPoint(37);
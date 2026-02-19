
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v16 = {

        o(a5, a6) {
FuzzerInjectionPoint(4);
            function f8() {
FuzzerInjectionPoint(5);
                new Int16Array();
FuzzerInjectionPoint(6);
                function f10() {
FuzzerInjectionPoint(7);
                    return f10;
FuzzerInjectionPoint(8);
                }
FuzzerInjectionPoint(9);
                Math.asin(f10);
FuzzerInjectionPoint(10);
                /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy;
FuzzerInjectionPoint(11);
                return a1;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f8();
FuzzerInjectionPoint(14);
            f8();
FuzzerInjectionPoint(15);
            %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(16);
            return a6;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    try { v16.o(); } catch (e) {}
FuzzerInjectionPoint(20);
    try { v16.o(); } catch (e) {}
FuzzerInjectionPoint(21);
    return v16;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
f0(f0, f0, f0);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
f0();

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { Date.toISOString(); } catch (e) {}
FuzzerInjectionPoint(2);
[0.24554704157294638,0.6401294655663186,-5.0078912907408763e+306,-2.0,0.7761597438617374,1e-15,-1e-15,2.2250738585072014e-308,4.288225455764511];
FuzzerInjectionPoint(3);
[1000000000000.0,7.525143405679035,1.7976931348623157e+308,840901.3825506894];
FuzzerInjectionPoint(4);
~-748.4647372563942;
FuzzerInjectionPoint(5);
function f9() {
FuzzerInjectionPoint(6);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(8);
        function f12() {
FuzzerInjectionPoint(9);
            for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(10);
                function f14() {
FuzzerInjectionPoint(11);
                    const v15 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(12);
                    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(13);
                        const v17 = v15[v16];
FuzzerInjectionPoint(14);
                        v17 * v15;
FuzzerInjectionPoint(15);
                        v15 != v17;
FuzzerInjectionPoint(16);
                    }
FuzzerInjectionPoint(17);
                    return f14;
FuzzerInjectionPoint(18);
                }
FuzzerInjectionPoint(19);
                f14();
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        f12();
FuzzerInjectionPoint(23);
        f12();
FuzzerInjectionPoint(24);
        %OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(25);
        f12();
FuzzerInjectionPoint(26);
        v11 >>> v11;
FuzzerInjectionPoint(27);
        function f26(a27, a28, a29, a30) {
FuzzerInjectionPoint(28);
        }
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f9();
FuzzerInjectionPoint(32);
f9();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(34);
f9();
FuzzerInjectionPoint(35);
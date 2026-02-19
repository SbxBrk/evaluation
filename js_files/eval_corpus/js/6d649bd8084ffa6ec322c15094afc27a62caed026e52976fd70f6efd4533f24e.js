
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = a2?.__lookupGetter__;
FuzzerInjectionPoint(3);
    try { v3(2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(4);
    let v5;
FuzzerInjectionPoint(5);
    try { v5 = v3(v3); } catch (e) {}
FuzzerInjectionPoint(6);
    function f6() {
FuzzerInjectionPoint(7);
        return f6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f7() {
FuzzerInjectionPoint(10);
        const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
        v8.pop();
FuzzerInjectionPoint(12);
        function f10(a11) {
FuzzerInjectionPoint(13);
            return v8;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        const v14 = {};
FuzzerInjectionPoint(16);
        class C15 {

            static {
FuzzerInjectionPoint(18);
                function f17(a18, a19, a20, a21) {
FuzzerInjectionPoint(19);
                    try {
FuzzerInjectionPoint(20);
                        a18[9] /= f10;
FuzzerInjectionPoint(21);
                    } catch(e22) {
FuzzerInjectionPoint(22);
                    }
FuzzerInjectionPoint(23);
                }
FuzzerInjectionPoint(24);
                f17(13n, 256n, v14);
FuzzerInjectionPoint(25);
            }

        }
FuzzerInjectionPoint(27);
        return f7;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    f7();
FuzzerInjectionPoint(30);
    f7();
FuzzerInjectionPoint(31);
    %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(32);
    f7();
FuzzerInjectionPoint(33);
    v5 ?? v5;
FuzzerInjectionPoint(34);
    const v28 = [];
FuzzerInjectionPoint(35);
    v28.length;
FuzzerInjectionPoint(36);
    const v30 = [v28];
FuzzerInjectionPoint(37);
    function f31() {
FuzzerInjectionPoint(38);
        return Math.cbrt(f31);
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    f31.d = f31;
FuzzerInjectionPoint(41);
    f31.length;
FuzzerInjectionPoint(42);
    v30.length %= ("boolean").length;
FuzzerInjectionPoint(43);
    return f1;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f1(f1());
FuzzerInjectionPoint(46);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(47);
f1(f1);
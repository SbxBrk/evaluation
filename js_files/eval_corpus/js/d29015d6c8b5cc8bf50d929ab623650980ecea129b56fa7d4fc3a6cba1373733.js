
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        const v4 = a3?.__lookupGetter__;
FuzzerInjectionPoint(4);
        try { v4(2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(5);
        let v6;
FuzzerInjectionPoint(6);
        try { v6 = v4(); } catch (e) {}
FuzzerInjectionPoint(7);
        function f7() {
FuzzerInjectionPoint(8);
            const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
            v8.pop();
FuzzerInjectionPoint(10);
            function f10(a11) {
FuzzerInjectionPoint(11);
                return v8;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            const v14 = {};
FuzzerInjectionPoint(14);
            class C15 {

                static {
FuzzerInjectionPoint(16);
                    function f17(a18, a19, a20, a21) {
FuzzerInjectionPoint(17);
                        try {
FuzzerInjectionPoint(18);
                            a18[9] /= f10;
FuzzerInjectionPoint(19);
                        } catch(e22) {
FuzzerInjectionPoint(20);
                        }
FuzzerInjectionPoint(21);
                        return this;
FuzzerInjectionPoint(22);
                    }
FuzzerInjectionPoint(23);
                    f17(13n, 256n, v14);
FuzzerInjectionPoint(24);
                }

            }
FuzzerInjectionPoint(26);
            return f7;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        f7();
FuzzerInjectionPoint(29);
        f7();
FuzzerInjectionPoint(30);
        %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(31);
        f7();
FuzzerInjectionPoint(32);
        v6 ?? v6;
FuzzerInjectionPoint(33);
        const v28 = [];
FuzzerInjectionPoint(34);
        v28.length;
FuzzerInjectionPoint(35);
        const v30 = [v28];
FuzzerInjectionPoint(36);
        function f31() {
FuzzerInjectionPoint(37);
            Math.cbrt(f31);
FuzzerInjectionPoint(38);
        }
FuzzerInjectionPoint(39);
        f31.d = f31;
FuzzerInjectionPoint(40);
        f31.length;
FuzzerInjectionPoint(41);
        v30.length %= ("boolean").length;
FuzzerInjectionPoint(42);
        return f2;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    f2();
FuzzerInjectionPoint(45);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(46);
    f2(f2);
FuzzerInjectionPoint(47);
    return f0;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
f0();
FuzzerInjectionPoint(50);
f0();
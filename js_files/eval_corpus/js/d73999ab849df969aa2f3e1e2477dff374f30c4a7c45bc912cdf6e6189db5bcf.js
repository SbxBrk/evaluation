
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(32);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        [f6];
FuzzerInjectionPoint(6);
        return f6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = v5[1073741824];
FuzzerInjectionPoint(9);
    const v9 = v8 >>> v8;
FuzzerInjectionPoint(10);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(11);
        function f11() {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        function f13(a14) {
FuzzerInjectionPoint(14);
            const v15 = f13 & f13;
FuzzerInjectionPoint(15);
            const v18 = {

                o(a17) {
FuzzerInjectionPoint(17);
                    this.d ||= a14;
FuzzerInjectionPoint(18);
                    return v15;
FuzzerInjectionPoint(19);
                },

            };
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        f13(-14n);
FuzzerInjectionPoint(23);
        f13(f11);
FuzzerInjectionPoint(24);
        v3[v9] = v9;
FuzzerInjectionPoint(25);
        function f21() {
FuzzerInjectionPoint(26);
            return v8;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    return v5;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f4();
FuzzerInjectionPoint(32);
f4();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(34);
f4();
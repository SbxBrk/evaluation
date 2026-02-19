
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(4);
            ("a").replaceAll(v1);
FuzzerInjectionPoint(5);
            return [0, 10];
FuzzerInjectionPoint(6);
        })();

        (() => {
FuzzerInjectionPoint(8);
            class C8 {

            }
FuzzerInjectionPoint(10);
            function f9() {
FuzzerInjectionPoint(11);
                return C8;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            function f10(a11) {
FuzzerInjectionPoint(14);
                const v14 = new f9(Int8Array, a11, C8, a11, C8, ...arguments);
FuzzerInjectionPoint(15);
                v14.toString = f9;
FuzzerInjectionPoint(16);
                v14.toString(f0, v14, v14);
FuzzerInjectionPoint(17);
                return i6;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            f10(f10(v1));
FuzzerInjectionPoint(20);
            return i6;
FuzzerInjectionPoint(21);
        })();

        ) {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    function f22() {
FuzzerInjectionPoint(25);
        return v1;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    f22();
FuzzerInjectionPoint(28);
    return f0;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const t29 = f0();
FuzzerInjectionPoint(31);
t29();
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(34);
f0();
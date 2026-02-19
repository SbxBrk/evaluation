
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(3069);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    let v4 = 9;
FuzzerInjectionPoint(4);
    v4++;
FuzzerInjectionPoint(5);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
        const v11 = Math.log(v4);
FuzzerInjectionPoint(7);
        const v12 = {};
FuzzerInjectionPoint(8);
        const v13 = v12.constructor;
FuzzerInjectionPoint(9);
        v13();
FuzzerInjectionPoint(10);
        v11.d = v13;
FuzzerInjectionPoint(11);
        return v12;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v15 = f6();
FuzzerInjectionPoint(14);
    f6(v15, f6, v4);
FuzzerInjectionPoint(15);
    f6(f6, 3069, 3069);
FuzzerInjectionPoint(16);
    for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(17);
        const v19 = v2[v18];
FuzzerInjectionPoint(18);
        v19 + v19;
FuzzerInjectionPoint(19);
        class C21 {

        }
FuzzerInjectionPoint(21);
        function f22() {
FuzzerInjectionPoint(22);
            return v15;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return v4;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f3();
FuzzerInjectionPoint(28);
f3();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(30);
f3();

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v15 = Float32Array[49];
FuzzerInjectionPoint(2);
function f17() {
FuzzerInjectionPoint(3);
    for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(4);
        let v19 = v18 - v18;
FuzzerInjectionPoint(5);
        v19++;
FuzzerInjectionPoint(6);
        const v24 = /W/dsgi.flags;
FuzzerInjectionPoint(7);
        v24 == v24;
FuzzerInjectionPoint(8);
        const v26 = ~v19;
FuzzerInjectionPoint(9);
        v18++;
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f17);
FuzzerInjectionPoint(11);
        const v28 = [146];
FuzzerInjectionPoint(12);
        try { v28.findLastIndex(v15); } catch (e) {}
FuzzerInjectionPoint(13);
        const v31 = undefined & undefined;
FuzzerInjectionPoint(14);
        const v32 = v31 * v31;
FuzzerInjectionPoint(15);
        class C34 {

            [536870889] = 536870889;

        }
FuzzerInjectionPoint(18);
        v32 / v32;
FuzzerInjectionPoint(19);
        function f36(a37, a38, a39) {
FuzzerInjectionPoint(20);
            return a39 > v26;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return f17;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f17();
FuzzerInjectionPoint(26);
const t24 = f17();
FuzzerInjectionPoint(27);
t24();
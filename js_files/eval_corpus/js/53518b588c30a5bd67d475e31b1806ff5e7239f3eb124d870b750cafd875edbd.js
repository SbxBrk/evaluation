
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -663532.7850352083;
FuzzerInjectionPoint(3);
    ~(v1++);
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        const v7 = 151 / 151;
FuzzerInjectionPoint(6);
        let v8 = v7 / v7;
FuzzerInjectionPoint(7);
        function f9() {
FuzzerInjectionPoint(8);
            const v11 = undefined % undefined;
FuzzerInjectionPoint(9);
            v11 - v11;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f9();
FuzzerInjectionPoint(12);
        f9();
FuzzerInjectionPoint(13);
        v8++;
FuzzerInjectionPoint(14);
        const v16 = new Uint32Array(151);
FuzzerInjectionPoint(15);
        v16[127];
FuzzerInjectionPoint(16);
        return v16.values()?.next;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f5();
FuzzerInjectionPoint(19);
    f5();
FuzzerInjectionPoint(20);
    const v27 = {

        n(a23, a24, a25, a26) {
FuzzerInjectionPoint(22);
            return v1;
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(29);
f0();
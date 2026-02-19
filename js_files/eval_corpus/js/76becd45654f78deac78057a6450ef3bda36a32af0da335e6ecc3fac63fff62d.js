
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = new Uint16Array(a4, a2);
FuzzerInjectionPoint(3);
    function F7(a9, a10) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        this.f = 665;
FuzzerInjectionPoint(6);
        const v11 = [0.6245680898945379,680983.6864754974];
FuzzerInjectionPoint(7);
        function f12() {
FuzzerInjectionPoint(8);
            return v11[1];
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        for (let i15 = 0; i15 < 10; i15++) {
FuzzerInjectionPoint(11);
            const v21 = {};
FuzzerInjectionPoint(12);
            const v22 = {};
FuzzerInjectionPoint(13);
            const v23 = {};
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    new F7(a4, f1);
FuzzerInjectionPoint(17);
    new F7();
FuzzerInjectionPoint(18);
    let v27 = 10;
FuzzerInjectionPoint(19);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(20);
        v27--;
FuzzerInjectionPoint(21);
        const t19 = "I";
FuzzerInjectionPoint(22);
        delete t19[9];
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    new F7(a3, F7);
FuzzerInjectionPoint(25);
    return v6;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v31 = f1(665, f1, 665);
FuzzerInjectionPoint(28);
const v32 = f1();
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(30);
f1(v31, v32, f1);
FuzzerInjectionPoint(31);
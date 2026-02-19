
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [14668];
FuzzerInjectionPoint(2);
let v2 = {

    get c() {
FuzzerInjectionPoint(4);
        return v0;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(8);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(9);
        const v11 = {};
FuzzerInjectionPoint(10);
        let v13 = {};
FuzzerInjectionPoint(11);
        for (const v14 of v0) {
FuzzerInjectionPoint(12);
            v2.toString();
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const v17 = v11.constructor.is(a9);
FuzzerInjectionPoint(15);
        function f18(a19) {
FuzzerInjectionPoint(16);
            v2 += v17;
FuzzerInjectionPoint(17);
            [v13,,Uint8ClampedArray] = a9;
FuzzerInjectionPoint(18);
            return v2;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        return f3;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f7();
FuzzerInjectionPoint(23);
    f7();
FuzzerInjectionPoint(24);
    return f7;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f3(v2, v0, f3(f3, v0, v0));
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(28);
f3();

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 129;
FuzzerInjectionPoint(2);
function F1() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        Math.trunc(v0);
FuzzerInjectionPoint(6);
        v0--;
FuzzerInjectionPoint(7);
        let v7 = 0.6605149937330983;
FuzzerInjectionPoint(8);
        const v8 = v7--;
FuzzerInjectionPoint(9);
        function f9() {
FuzzerInjectionPoint(10);
            return v7;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return v8;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v10 = new f3();
FuzzerInjectionPoint(15);
    v10.constructor(f3);
FuzzerInjectionPoint(16);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
    f3();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F1();
FuzzerInjectionPoint(20);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    let v4 = undefined;
FuzzerInjectionPoint(6);
    function f5() {
FuzzerInjectionPoint(7);
        const v6 = [536870912,4];
FuzzerInjectionPoint(8);
        const v9 = typeof F0 === "number";
FuzzerInjectionPoint(9);
        v4 = v9;
FuzzerInjectionPoint(10);
        v6.length = 1073741823;
FuzzerInjectionPoint(11);
        let [,v11,v12,v13] = v6;
FuzzerInjectionPoint(12);
        v11 | v11;
FuzzerInjectionPoint(13);
        v12 ?? v12;
FuzzerInjectionPoint(14);
        return v9;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f5();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2(F0);
FuzzerInjectionPoint(19);
f2(F0);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(21);
f2(F0);
FuzzerInjectionPoint(22);
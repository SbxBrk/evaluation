
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = a3?.toString;
FuzzerInjectionPoint(3);
    try { v6(); } catch (e) {}
FuzzerInjectionPoint(4);
    new Float64Array(a4);
FuzzerInjectionPoint(5);
    ([-1.6569100294004997]).flat(a4);
FuzzerInjectionPoint(6);
    const v13 = new Float64Array();
FuzzerInjectionPoint(7);
    function f14(a15, a16) {
FuzzerInjectionPoint(8);
        return a4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    for (let [...v17] of "maxByteLength") {
FuzzerInjectionPoint(11);
        const v19 = ["o"];
FuzzerInjectionPoint(12);
        Reflect.apply(Math.round, "o", v19);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    v13[Symbol.toPrimitive] = f14;
FuzzerInjectionPoint(15);
    v13[134] = v13;
FuzzerInjectionPoint(16);
    const v24 = [348.8277428642059];
FuzzerInjectionPoint(17);
    const v25 = [-1000000.0,1.0,NaN,-1.7976931348623157e+308,1e-15,-566.6526311815971,-1000000000.0];
FuzzerInjectionPoint(18);
    function F26(a28, a29) {
FuzzerInjectionPoint(19);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    new F26(v25, v24);
FuzzerInjectionPoint(22);
    const v31 = {};
FuzzerInjectionPoint(23);
    const v32 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(24);
    function F33(a35, a36) {
FuzzerInjectionPoint(25);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    const v37 = new F33(v32);
FuzzerInjectionPoint(28);
    return v37;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f2();
FuzzerInjectionPoint(31);
f2();
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(33);
f2();
FuzzerInjectionPoint(34);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [1000000000000.0,1.707640977331252];
FuzzerInjectionPoint(3);
    function f3(a4, a5) {
FuzzerInjectionPoint(4);
        function F7() {
FuzzerInjectionPoint(5);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v9 = new F7();
FuzzerInjectionPoint(8);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(9);
            v9["p" + v10] = v10;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v13 = Array();
FuzzerInjectionPoint(12);
        const v14 = { __proto__: v13 };
FuzzerInjectionPoint(13);
        v14[Symbol.isConcatSpreadable] = v14;
FuzzerInjectionPoint(14);
        return v14.push(v2);
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    try { f3(f0, f0); } catch (e) {}
FuzzerInjectionPoint(17);
    const v19 = [2093289100,127,1034543053,256,1572481309,129,435449558,1197506727,292118752,-4294967296];
FuzzerInjectionPoint(18);
    for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(19);
        v19["p" + v20] = v20;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return v2;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0(f0());
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
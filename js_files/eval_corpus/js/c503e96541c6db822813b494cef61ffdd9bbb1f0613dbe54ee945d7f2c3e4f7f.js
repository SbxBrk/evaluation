
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f6() {
FuzzerInjectionPoint(3);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(4);
            const v9 = (257 * v7) >> 1;
FuzzerInjectionPoint(5);
            try { v9(); } catch (e) {}
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return a5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f6();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(1, 257, 257);
FuzzerInjectionPoint(13);
const v14 = {};
FuzzerInjectionPoint(14);
v14[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(15);
const v17 = new Int16Array();
FuzzerInjectionPoint(16);
v17.valueOf = f2;
FuzzerInjectionPoint(17);
v17[11] = v17;
FuzzerInjectionPoint(18);
("pop").codePointAt(v14);
FuzzerInjectionPoint(19);
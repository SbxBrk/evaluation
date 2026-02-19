
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
const v6 = new Uint8Array();
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    const v9 = {};
FuzzerInjectionPoint(5);
    v9.f = v9;
FuzzerInjectionPoint(6);
    const v10 = v6[809];
FuzzerInjectionPoint(7);
    let v11;
FuzzerInjectionPoint(8);
    try { v11 = v10(v10, v10, 809, f7, a8, Int8Array); } catch (e) {}
FuzzerInjectionPoint(9);
    v11 ?? v11;
FuzzerInjectionPoint(10);
    new BigInt64Array(10);
FuzzerInjectionPoint(11);
    for (const v19 in "toTimeString") {
FuzzerInjectionPoint(12);
        function F20(a22, a23, a24) {
FuzzerInjectionPoint(13);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
            this.h = a24;
FuzzerInjectionPoint(15);
            this.f = v19;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        new F20();
FuzzerInjectionPoint(18);
        new F20("toTimeString");
FuzzerInjectionPoint(19);
        new F20("undefined", 256, 256);
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    v11 ?? v11;
FuzzerInjectionPoint(22);
    this.console;
FuzzerInjectionPoint(23);
    this[10] = v2;
FuzzerInjectionPoint(24);
    this[10] = 10;
FuzzerInjectionPoint(25);
    return this;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f7();
FuzzerInjectionPoint(28);
f7();
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(30);
f7();
FuzzerInjectionPoint(31);
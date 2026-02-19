
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 809;
FuzzerInjectionPoint(2);
const v1 = v0++;
FuzzerInjectionPoint(3);
const v3 = new Uint8Array();
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    const v6 = v3[v0];
FuzzerInjectionPoint(6);
    try { v6(); } catch (e) {}
FuzzerInjectionPoint(7);
    function f8() {
FuzzerInjectionPoint(8);
        const v9 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(10);
            [v9[v10]];
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    try { f8.call(); } catch (e) {}
FuzzerInjectionPoint(14);
    f8();
FuzzerInjectionPoint(15);
    for (const v16 in "toTimeString") {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const t16 = this.constructor;
FuzzerInjectionPoint(18);
    t16(f8);
FuzzerInjectionPoint(19);
    return v1;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new f4(v1);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(23);
f4();
FuzzerInjectionPoint(24);
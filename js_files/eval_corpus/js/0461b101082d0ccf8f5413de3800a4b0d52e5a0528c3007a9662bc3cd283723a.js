
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new Int32Array();
FuzzerInjectionPoint(5);
const v8 = new Uint16Array(3654);
FuzzerInjectionPoint(6);
const v9 = v8.join(BigInt64Array);
FuzzerInjectionPoint(7);
[4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(8);
const v11 = [-16787,-1098236850];
FuzzerInjectionPoint(9);
v11[4];
FuzzerInjectionPoint(10);
[-207.33561035990272,v11,v9];
FuzzerInjectionPoint(11);
gc();
FuzzerInjectionPoint(12);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [268435440,-5488,-2147483649,536870889,-1246036791,-11,-350,20024,1000];
FuzzerInjectionPoint(2);
v2[5] = v2;
FuzzerInjectionPoint(3);
function F3(a5, a6) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v7 = this.constructor;
FuzzerInjectionPoint(6);
    try { new v7(); } catch (e) {}
FuzzerInjectionPoint(7);
    Math.random();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F3();
FuzzerInjectionPoint(10);
const v13 = new Int8Array();
FuzzerInjectionPoint(11);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(12);
    v13.join();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array();
FuzzerInjectionPoint(2);
const v3 = new Float64Array();
FuzzerInjectionPoint(3);
[3.304732527738121,0.4877264063496559,1000000.0,4.823372383858803,606234.7872324677,-2.0,0.7859162287329075,NaN];
FuzzerInjectionPoint(4);
const v8 = 536870889n + 536870889n;
FuzzerInjectionPoint(5);
const v10 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(6);
class C11 {

}
FuzzerInjectionPoint(8);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(9);
    const v12 = v10.toSpliced();
FuzzerInjectionPoint(10);
    function F13(a15, a16, a17) {
FuzzerInjectionPoint(11);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
        a16++;
FuzzerInjectionPoint(13);
        const v19 = a17?.entries;
FuzzerInjectionPoint(14);
        try { new v19(Uint32Array, v8, 257, v19, v3); } catch (e) {}
FuzzerInjectionPoint(15);
        this.c = v12;
FuzzerInjectionPoint(16);
        this.a = 1137335585n;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    new F13();
FuzzerInjectionPoint(19);
    new F13(C11, v12);
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v1.buffer.transfer();

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.0758139300715136,-534.3784517333147,-119331.06464463042,-1.23446868801047e+308,0.7711819372796315,-3.0,5.245042570010709e+307,-1.0,8.660843969210575,-755223.1698112144];
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = [v0,v0,v0,v0];
FuzzerInjectionPoint(6);
class C6 {

    constructor() {
FuzzerInjectionPoint(8);
        const v8 = this.constructor;
FuzzerInjectionPoint(9);
        try { new v8(v5, v5); } catch (e) {}
FuzzerInjectionPoint(10);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(11);
            v10 + v10;
FuzzerInjectionPoint(12);
            v5[v10] = v10;
FuzzerInjectionPoint(13);
            v0 instanceof F1;
FuzzerInjectionPoint(14);
        }

    }

}
FuzzerInjectionPoint(17);
new C6();
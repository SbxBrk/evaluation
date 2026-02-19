
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        Symbol.dispose;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v9 = new C3(-650529911, 4294967296);
FuzzerInjectionPoint(7);
const v10 = new C3(4294967296, -45201);
FuzzerInjectionPoint(8);
const v11 = [-4.9113317322763805,0.21267962356813785,-1.726662471788202e+306,1.7976931348623157e+308,1000000000.0,0.6151278786290003];
FuzzerInjectionPoint(9);
function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f12(v9, v11, 4294967296, v10);
FuzzerInjectionPoint(12);
new BigInt64Array(129);
FuzzerInjectionPoint(13);
const v22 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(14);
v22[9] = v22;
FuzzerInjectionPoint(15);
const v23 = [-16787,-1098236850];
FuzzerInjectionPoint(16);
const v24 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(17);
function F25(a27, a28) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
    try { v9.unshift(v23); } catch (e) {}
FuzzerInjectionPoint(20);
    this.g = a27;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v30 = new F25(v22, v22);
FuzzerInjectionPoint(23);
[v30,v23,[v22,1e-15,0.7445986454425726,v23,-207.33561035990272],-207.33561035990272,v24];
FuzzerInjectionPoint(24);
gc();
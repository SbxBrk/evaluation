
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #b;

    static ["number"];

    static #g = "number";

    static #c;

    ["number"];

    get maxByteLength() {
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            super.m();
FuzzerInjectionPoint(10);
        } catch(e6) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return this;
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C3();
FuzzerInjectionPoint(16);
const v8 = new C3();
FuzzerInjectionPoint(17);
new C3(v8);
FuzzerInjectionPoint(18);
[-2.220446049250313e-16];
FuzzerInjectionPoint(19);
[0.1692813985550664,-1000000000000.0,1.7197658118881516e+308,5.0,0.9796341642348965,2.0,2.220446049250313e-16];
FuzzerInjectionPoint(20);
[9.00709219022424e+307,-1.3198265106202007e+308,2.2250738585072014e-308,3.0,3.0,-4.0,-1000000000000.0,0.8898081575750616,0.4157482211244553];
FuzzerInjectionPoint(21);
function f13() {
FuzzerInjectionPoint(22);
    return v8;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
[-50807];
FuzzerInjectionPoint(25);
[5,65537,25100,-1,1073741824,1,268435440,-1288495895,-1673102144];
FuzzerInjectionPoint(26);
[-4294967295,56529,-1,1,-1078489682];
FuzzerInjectionPoint(27);
const v18 = ["string","string","string"];
FuzzerInjectionPoint(28);
async function f19(a20, a21) {
FuzzerInjectionPoint(29);
    const v22 = v18[2];
FuzzerInjectionPoint(30);
    await {};
FuzzerInjectionPoint(31);
    return v22;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f19(v18, v18);
FuzzerInjectionPoint(34);
%PrepareFunctionForOptimization(f19);
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f19);
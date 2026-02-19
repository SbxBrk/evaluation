
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ["-5501","toString","5"];
FuzzerInjectionPoint(2);
const v4 = ["5","toString",v3];
FuzzerInjectionPoint(3);
[[[v4,"-5501",v4,v3],v3],"5",[v4]];
FuzzerInjectionPoint(4);
const v12 = {

    set a(a10) {
FuzzerInjectionPoint(6);
    },

    get a() {
FuzzerInjectionPoint(8);
        return this;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
const v13 = [16,-9007199254740991,268435440,-43214,1751605062];
FuzzerInjectionPoint(12);
let v15 = -4.783644909727003;
FuzzerInjectionPoint(13);
function f16(a17, a18, a19) {
FuzzerInjectionPoint(14);
    const v24 = {

        n(a21, a22) {
FuzzerInjectionPoint(16);
            ++v15;
FuzzerInjectionPoint(17);
            return a21;
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    return "toString";
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new WeakMap();
FuzzerInjectionPoint(23);
delete v13.length;
FuzzerInjectionPoint(24);
try {
FuzzerInjectionPoint(25);
} catch(e27) {
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
try {
FuzzerInjectionPoint(28);
const t0 = "MIN_VALUE";
FuzzerInjectionPoint(29);
t0();
FuzzerInjectionPoint(30);
} catch (e) {}
FuzzerInjectionPoint(31);
[];
FuzzerInjectionPoint(32);
let v31 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(33);
v31 &= v31;
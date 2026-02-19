
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870888,256,-1970608692,-46367,64,268435441];
FuzzerInjectionPoint(2);
const v1 = [-2147483649,-576222634,16870,-16,128,-9223372036854775808,-9007199254740992];
FuzzerInjectionPoint(3);
const v2 = [257,0,16,-12,-1545663704,60054,-1073741824,-350588351];
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v10 = {

        set f(a7) {
FuzzerInjectionPoint(7);
        },

        set g(a9) {
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v11 = f3(v2, v1);
FuzzerInjectionPoint(14);
const v12 = f3(v2, v0);
FuzzerInjectionPoint(15);
const v13 = f3(v12, v1);
FuzzerInjectionPoint(16);
function F17(a19, a20) {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
%VerifyType(-1966883540);
FuzzerInjectionPoint(20);
const v21 = v2.__proto__;
FuzzerInjectionPoint(21);
[v21,v2,[v21],-1966883540];
FuzzerInjectionPoint(22);
[v11,v11,v0];
FuzzerInjectionPoint(23);
const v25 = new F17(-256, v12);
FuzzerInjectionPoint(24);
const v26 = new F17(-256, v12);
FuzzerInjectionPoint(25);
new F17(-536870912, v11);
FuzzerInjectionPoint(26);
function F28(a30, a31, a32) {
FuzzerInjectionPoint(27);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
new F28(v25, v1, v12);
FuzzerInjectionPoint(30);
new F28(v26, v1, v13);
FuzzerInjectionPoint(31);
new F28(v26, v0, v11);
FuzzerInjectionPoint(32);
[-2147483649,341926594,5];
FuzzerInjectionPoint(33);
[-2,-35837,12198,-632419548,1481344592,1073741824,1000,8,-36503,-1];
FuzzerInjectionPoint(34);
const v38 = [65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(35);
const v40 = [536870912,1979792005,-1024];
FuzzerInjectionPoint(36);
const v41 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(37);
const v42 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(38);
class C43 {

    static #o(a45, a46, a47, a48) {
FuzzerInjectionPoint(40);
        for (let v49 = 0; v49 < 32; v49++) {
FuzzerInjectionPoint(41);
            v40["p"] = v49;
FuzzerInjectionPoint(42);
        }
FuzzerInjectionPoint(43);
        return v38;
FuzzerInjectionPoint(44);
    }

}
FuzzerInjectionPoint(46);
v42.toSpliced(C43, v41);
FuzzerInjectionPoint(47);
%PrepareFunctionForOptimization(Array);
FuzzerInjectionPoint(48);
%OptimizeFunctionOnNextCall(Array);
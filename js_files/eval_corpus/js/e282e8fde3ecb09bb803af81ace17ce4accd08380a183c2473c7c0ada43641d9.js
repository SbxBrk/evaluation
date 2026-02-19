
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = /8s/mvsgi;
FuzzerInjectionPoint(2);
const v10 = {

    set a(a9) {
FuzzerInjectionPoint(4);
        super[a9] = a9;
FuzzerInjectionPoint(5);
    },

    h: v4,

};
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f12(a13) {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(v10, 65536, { enumerable: true, get: f11, set: f12 });
FuzzerInjectionPoint(13);
const v14 = [65536];
FuzzerInjectionPoint(14);
[-1155678228,-2070504762,-2147483647,5,2147483649,457089697];
FuzzerInjectionPoint(15);
v14[0] = v14;
FuzzerInjectionPoint(16);
[-1.338299283308868e+308,-8.051465758770405,-1e-15,-2.0,3.0,672.3031179185502];
FuzzerInjectionPoint(17);
[1.0,3.0,6.454833268813993e+307,0.8454314772381801,-1000.0];
FuzzerInjectionPoint(18);
function F19(a21, a22) {
FuzzerInjectionPoint(19);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
function f23() {
FuzzerInjectionPoint(22);
    function f24(a25) {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    Math.round(Math);
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f23();
FuzzerInjectionPoint(27);
f23();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(29);
f23();
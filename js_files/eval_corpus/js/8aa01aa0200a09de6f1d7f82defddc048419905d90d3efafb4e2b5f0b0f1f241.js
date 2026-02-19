
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    for (const v7 of v0) {
FuzzerInjectionPoint(4);
        [a5,[[a3,4294967295]],f2,a3,v7];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    16 > 4294967295;
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2(4294967295, 4294967295, f2);
FuzzerInjectionPoint(10);
f2(4294967295, f2, f2);
FuzzerInjectionPoint(11);
const v14 = [1.0,-2.2250738585072014e-308,9.034062454286975,-2.0,1.429696379458301,-1000.0,8.555806899205212];
FuzzerInjectionPoint(12);
const v15 = [-1e-15,648.3662810087444,2.1200520667748356e+307,-981723.4352133417,0.25117258528949926,0.23098906680523612,Infinity];
FuzzerInjectionPoint(13);
const v16 = [4.041172658914224];
FuzzerInjectionPoint(14);
function F17(a19, a20) {
FuzzerInjectionPoint(15);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
    this.g = a20;
FuzzerInjectionPoint(17);
    this.c = a19;
FuzzerInjectionPoint(18);
    this.a = v0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
function f22() {
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
WeakSet.toString = f22;
FuzzerInjectionPoint(23);
function f23(a24, a25, a26) {
FuzzerInjectionPoint(24);
    -4294967295 !== -4294967295;
FuzzerInjectionPoint(25);
    const v31 = Array(1);
FuzzerInjectionPoint(26);
    v31.at(v31);
FuzzerInjectionPoint(27);
    const v34 = ["e"];
FuzzerInjectionPoint(28);
    let v35;
FuzzerInjectionPoint(29);
    try { v35 = v34.filter(Array, a25); } catch (e) {}
FuzzerInjectionPoint(30);
    return v35;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v36 = new F17(v0, v15);
FuzzerInjectionPoint(33);
class C37 {

}
FuzzerInjectionPoint(35);
function f38() {
FuzzerInjectionPoint(36);
    const v39 = {};
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
const v40 = new F17(v14, v14);
FuzzerInjectionPoint(39);
function F41(a43, a44, a45) {
FuzzerInjectionPoint(40);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(41);
    function f46() {
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    function F48() {
FuzzerInjectionPoint(44);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    function* f50(a51, a52, a53) {
FuzzerInjectionPoint(47);
        yield* "7";
FuzzerInjectionPoint(48);
        yield* F48;
FuzzerInjectionPoint(49);
        function f54() {
FuzzerInjectionPoint(50);
        }
FuzzerInjectionPoint(51);
        function f56() {
FuzzerInjectionPoint(52);
            Object.defineProperty([4,-61572,9,1957989437,1073741824,128,-2], -2, { get: Array, set: f54 });
FuzzerInjectionPoint(53);
        }
FuzzerInjectionPoint(54);
        f56();
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    f50();
FuzzerInjectionPoint(57);
    %OptimizeMaglevOnNextCall(f50);
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
new F41(v0, v0);
FuzzerInjectionPoint(60);
new F41(v16, v15, v36);
FuzzerInjectionPoint(61);
new F41(v16, v14, v40);
FuzzerInjectionPoint(62);
("object").valueOf("object", "object");
FuzzerInjectionPoint(63);
function f65() {
FuzzerInjectionPoint(64);
}

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v5;
FuzzerInjectionPoint(5);
try { v5 = WeakSet.n(); } catch (e) {}
FuzzerInjectionPoint(6);
v5 ?? v5;
FuzzerInjectionPoint(7);
f0(Int16Array);
FuzzerInjectionPoint(8);
f0(Int16Array);
FuzzerInjectionPoint(9);
[1000000000.0,-2.220446049250313e-16,-925.6591578101703,-2.220446049250313e-16,384290.26921047806,-2.220446049250313e-16,0.08584487167922339,1.7976931348623157e+308,-76.0361676215939];
FuzzerInjectionPoint(10);
const v10 = [2.7439463878534746e+307,1000.0];
FuzzerInjectionPoint(11);
const v11 = [-843578.3740563078];
FuzzerInjectionPoint(12);
function f12() {
FuzzerInjectionPoint(13);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(14);
        return a15;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(17);
        v11[v17];
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    try {
FuzzerInjectionPoint(20);
        const t19 = "name";
FuzzerInjectionPoint(21);
        t19[Int16Array] **= Uint8ClampedArray;
FuzzerInjectionPoint(22);
        function f21() {
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
    } catch(e22) {
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    return f13;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
class C23 {

}
FuzzerInjectionPoint(30);
const v24 = [13,536870887,-1,747125564,0,4294967295,-42175,6,1073741824,1073741824];
FuzzerInjectionPoint(31);
const v25 = [268435456,1029167494,268435456,-1,-5163,1000];
FuzzerInjectionPoint(32);
v25.indexOf(v24, v25);
FuzzerInjectionPoint(33);
const v30 = {

    [v10]: undefined,

    get f() {
FuzzerInjectionPoint(36);
        return v10;
FuzzerInjectionPoint(37);
    },

    get f() {
FuzzerInjectionPoint(39);
        return this;
FuzzerInjectionPoint(40);
    },

};
FuzzerInjectionPoint(42);
f12();
FuzzerInjectionPoint(43);
f12();
FuzzerInjectionPoint(44);
%OptimizeMaglevOnNextCall(f12);
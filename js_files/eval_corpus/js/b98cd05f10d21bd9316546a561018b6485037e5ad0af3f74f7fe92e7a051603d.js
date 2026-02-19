
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = a5;
FuzzerInjectionPoint(4);
    this.g = 3.0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F3(3.6325411976408084);
FuzzerInjectionPoint(7);
const v7 = new F3(3.6325411976408084);
FuzzerInjectionPoint(8);
new F3(0.0);
FuzzerInjectionPoint(9);
const v10 = [v7,3.6325411976408084,[3.0,F3,3.0]];
FuzzerInjectionPoint(10);
[v10,3.0];
FuzzerInjectionPoint(11);
/9m\p{Script=Greek}/mdvsgi;
FuzzerInjectionPoint(12);
const v14 = /a{12z}?/dgi;
FuzzerInjectionPoint(13);
function f15() {
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f18() {
FuzzerInjectionPoint(16);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(17);
        v19 >>> v19;
FuzzerInjectionPoint(18);
        v19 >> v19;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v28 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(21);
    function f29() {
FuzzerInjectionPoint(22);
        function f30(a31) {
FuzzerInjectionPoint(23);
            Date(3.6325411976408084);
FuzzerInjectionPoint(24);
            return v14 || v10;
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        return f30;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    function f34(a35) {
FuzzerInjectionPoint(29);
        for (let v36 = 0; v36 < 100; v36++) {
FuzzerInjectionPoint(30);
            f18();
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    Object.defineProperty(v28, "valueOf", { get: f29, set: f34 });
FuzzerInjectionPoint(34);
    v28[0] = v28;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f18();
FuzzerInjectionPoint(37);
f18();
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(39);
f18();
FuzzerInjectionPoint(40);
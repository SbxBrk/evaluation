
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    Object.defineProperty(this, "d", { writable: true, enumerable: true, value: this });
FuzzerInjectionPoint(4);
    this.c = -657158616;
FuzzerInjectionPoint(5);
    this.d = a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = new F2(-657158616);
FuzzerInjectionPoint(8);
v6.d = v6;
FuzzerInjectionPoint(9);
new F2();
FuzzerInjectionPoint(10);
2455 - 2455;
FuzzerInjectionPoint(11);
let v13 = 0.10621942121589822;
FuzzerInjectionPoint(12);
const v14 = {};
FuzzerInjectionPoint(13);
function f16() {
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f17() {
FuzzerInjectionPoint(16);
    const v18 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(17);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(18);
        const v20 = v19 / v19;
FuzzerInjectionPoint(19);
        v20 >= v13;
FuzzerInjectionPoint(20);
        if (v19) {
FuzzerInjectionPoint(21);
            v13 = v20;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return Date;
FuzzerInjectionPoint(25);
    const v24 = Float64Array();
FuzzerInjectionPoint(26);
    function f26() {
FuzzerInjectionPoint(27);
        [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(28);
        function f28(a29) {
FuzzerInjectionPoint(29);
            v24.with();
FuzzerInjectionPoint(30);
            return a29;
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        f28.call();
FuzzerInjectionPoint(33);
        for (let v34 = 0; v34 < 5; v34++) {
FuzzerInjectionPoint(34);
            v34 || v34;
FuzzerInjectionPoint(35);
        }
FuzzerInjectionPoint(36);
        return v18;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f17();
FuzzerInjectionPoint(40);
f17();
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(42);
f17();
FuzzerInjectionPoint(43);

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static #c;

    toString(a4) {
FuzzerInjectionPoint(4);
        let v5;
FuzzerInjectionPoint(5);
        try { v5 = this.setYear(-3.3851408953675595); } catch (e) {}
FuzzerInjectionPoint(6);
        -(typeof v5);
FuzzerInjectionPoint(7);
        try {
FuzzerInjectionPoint(8);
            ("symbol").#c;
FuzzerInjectionPoint(9);
        } catch(e10) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        v5.#c;
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v12 = new C2();
FuzzerInjectionPoint(15);
const v14 = -Infinity;
FuzzerInjectionPoint(16);
let v16 = undefined;
FuzzerInjectionPoint(17);
function f17() {
FuzzerInjectionPoint(18);
    const v18 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(19);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(20);
        const v20 = v18[v19];
FuzzerInjectionPoint(21);
        v16--;
FuzzerInjectionPoint(22);
        const v22 = [-3.3851408953675595];
FuzzerInjectionPoint(23);
        let v23;
FuzzerInjectionPoint(24);
        try { v23 = v22.find(v18); } catch (e) {}
FuzzerInjectionPoint(25);
        try { v12.toString(-0.0, v19, v23, v14); } catch (e) {}
FuzzerInjectionPoint(26);
        function F26(a28, a29) {
FuzzerInjectionPoint(27);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
        }
FuzzerInjectionPoint(29);
        new F26(v20, 4294967296);
FuzzerInjectionPoint(30);
        new F26(v18, -64160);
FuzzerInjectionPoint(31);
        new F26(4.0, v19);
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    function f33(a34) {
FuzzerInjectionPoint(34);
        v18[f17] *= -3.3851408953675595;
FuzzerInjectionPoint(35);
        f33();
FuzzerInjectionPoint(36);
        return v18;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    f33.d = -0.0;
FuzzerInjectionPoint(39);
    for (const v36 in v18) {
FuzzerInjectionPoint(40);
        function F37(a39, a40, a41) {
FuzzerInjectionPoint(41);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(42);
        }
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    return -3.3851408953675595;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f17();
FuzzerInjectionPoint(47);
f17();
FuzzerInjectionPoint(48);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(49);
f17();
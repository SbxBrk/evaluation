
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = [-1589333413,9007199254740992];
FuzzerInjectionPoint(2);
function F8(a10, a11) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f12() {
FuzzerInjectionPoint(6);
    let v13 = -163530867;
FuzzerInjectionPoint(7);
    const v14 = v13--;
FuzzerInjectionPoint(8);
    v14 + v14;
FuzzerInjectionPoint(9);
    v13++;
FuzzerInjectionPoint(10);
    const v17 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
    let v18 = 4294967296;
FuzzerInjectionPoint(12);
    v18 << v18;
FuzzerInjectionPoint(13);
    v18++;
FuzzerInjectionPoint(14);
    const v21 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(15);
    try { v21.join(); } catch (e) {}
FuzzerInjectionPoint(16);
    const v23 = v21.fill;
FuzzerInjectionPoint(17);
    v23.length = v23;
FuzzerInjectionPoint(18);
    v23.apply(v23);
FuzzerInjectionPoint(19);
    const v25 = v23.valueOf();
FuzzerInjectionPoint(20);
    try { v25.apply(v25); } catch (e) {}
FuzzerInjectionPoint(21);
    v25 ?? v25;
FuzzerInjectionPoint(22);
    const v28 = typeof 2.0;
FuzzerInjectionPoint(23);
    v28 === "number";
FuzzerInjectionPoint(24);
    const v31 = [v25,v18];
FuzzerInjectionPoint(25);
    v31 ?? v31;
FuzzerInjectionPoint(26);
    const v33 = {

        [v28]: v31,

        g: v7,

        1073741824: 1.7889171390932558e+308,

        a: F8,

        h: v23,

    };
FuzzerInjectionPoint(33);
    v33[1073741824] = v33;
FuzzerInjectionPoint(34);
    for (let v34 = 0; v34 < 5; v34++) {
FuzzerInjectionPoint(35);
        v17 >>> v17;
FuzzerInjectionPoint(36);
        [v17,v13];
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
class C37 extends WeakMap {

}
FuzzerInjectionPoint(41);
C37.g = C37;
FuzzerInjectionPoint(42);
try { C37(); } catch (e) {}
FuzzerInjectionPoint(43);
C37.name;
FuzzerInjectionPoint(44);
try { C37(); } catch (e) {}
FuzzerInjectionPoint(45);
f12();
FuzzerInjectionPoint(46);
f12();
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(48);
f12();
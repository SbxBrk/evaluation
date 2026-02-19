
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static g = "b";

}
FuzzerInjectionPoint(4);
C2.constructor;
FuzzerInjectionPoint(5);
new C2();
FuzzerInjectionPoint(6);
const v5 = new C2();
FuzzerInjectionPoint(7);
const v6 = v5.constructor;
FuzzerInjectionPoint(8);
try { v6(); } catch (e) {}
FuzzerInjectionPoint(9);
new C2();
FuzzerInjectionPoint(10);
[];
FuzzerInjectionPoint(11);
[];
FuzzerInjectionPoint(12);
[];
FuzzerInjectionPoint(13);
const v13 = new BigUint64Array();
FuzzerInjectionPoint(14);
try { v13.set(); } catch (e) {}
FuzzerInjectionPoint(15);
const v17 = new Uint8ClampedArray();
FuzzerInjectionPoint(16);
v17[319];
FuzzerInjectionPoint(17);
9 >> 9;
FuzzerInjectionPoint(18);
new BigUint64Array();
FuzzerInjectionPoint(19);
("endsWith")[7];
FuzzerInjectionPoint(20);
-1950333684n + -1950333684n;
FuzzerInjectionPoint(21);
let v31 = 51639;
FuzzerInjectionPoint(22);
class C32 {

}
FuzzerInjectionPoint(24);
function f33() {
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
function f34() {
FuzzerInjectionPoint(27);
    const v35 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(28);
    v31 = -1671812276;
FuzzerInjectionPoint(29);
    const v37 = -Infinity;
FuzzerInjectionPoint(30);
    v37 << v37;
FuzzerInjectionPoint(31);
    for (let v39 = 0; v39 < 5; v39++) {
FuzzerInjectionPoint(32);
        v35[v39];
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    function f41(a42) {
FuzzerInjectionPoint(35);
        const v46 = {

            set b(a44) {
FuzzerInjectionPoint(37);
                C32 === v35;
FuzzerInjectionPoint(38);
            },

        };
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    const v48 = ("function").lastIndexOf();
FuzzerInjectionPoint(42);
    v48 % v48;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f34();
FuzzerInjectionPoint(45);
f34();
FuzzerInjectionPoint(46);
%OptimizeMaglevOnNextCall(f34);
FuzzerInjectionPoint(47);
f34();

// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [560840521n,560840521n,536870887n,-2n,536870887n];
FuzzerInjectionPoint(2);
const v4 = [v3,560840521n,v3,-2n];
FuzzerInjectionPoint(3);
try { v4.reduceRight(v3); } catch (e) {}
FuzzerInjectionPoint(4);
[v4,-2n];
FuzzerInjectionPoint(5);
function f13() {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        (-4294967295).trunc();
FuzzerInjectionPoint(8);
    } catch(e16) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v19 = {

        set b(a18) {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f20() {
FuzzerInjectionPoint(16);
    const v21 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(17);
    v21[5];
FuzzerInjectionPoint(18);
    const v23 = v21.pop();
FuzzerInjectionPoint(19);
    v23 !== v23;
FuzzerInjectionPoint(20);
    for (let v25 = 0; v25 < 5; v25++) {
FuzzerInjectionPoint(21);
        f20.e = v21;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f20();
FuzzerInjectionPoint(25);
f20();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f20);
FuzzerInjectionPoint(27);
f20();